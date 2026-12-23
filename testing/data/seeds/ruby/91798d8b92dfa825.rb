class C
end
r = Ractor.new do
  C::CONST = 'str'
end
begin
  r.join
rescue Ractor::RemoteError => e
  e.cause.message
end
