class C
  CONST = 'str'
end
r = Ractor.new do
  C::CONST
end
begin
  r.join
rescue Ractor::RemoteError => e
  e.cause.message
end
