-- Replace the placeholder only in the deployment, using the SHA-256 of the local token.
begin;

create function public.semillero_recuento_diario(p_token text, p_since timestamptz default null)
returns table (hasta timestamptz, nuevas bigint)
language plpgsql stable security definer
set search_path = ''
as $function$
declare
  -- Leave a short margin for the transaction that receives a new submission.
  cutoff timestamptz := statement_timestamp() - interval '5 minutes';
begin
  if p_token is null or p_token !~ '^[a-f0-9]{64}$'
     or encode(sha256(convert_to(p_token, 'UTF8')), 'hex') <> '__TOKEN_SHA256__' then
    raise insufficient_privilege using message = 'Acceso no autorizado';
  end if;

  if p_since is null then
    return query select cutoff, 0::bigint;
    return;
  end if;

  if not isfinite(p_since) or p_since > cutoff then
    raise invalid_parameter_value using message = 'Marca temporal no válida';
  end if;

  return query
  select cutoff, count(*)
  from public.seed_versions v
  where v.version = 1 and v.received_at >= p_since and v.received_at < cutoff;
end;
$function$;

revoke all on function public.semillero_recuento_diario(text, timestamptz)
  from public, anon, authenticated, service_role;
grant execute on function public.semillero_recuento_diario(text, timestamptz) to anon;

commit;
