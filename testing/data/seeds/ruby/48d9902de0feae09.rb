STR = "hello"
def str; STR; end
s = str() # fill const cache
begin
  Ractor.new{ str() }.join
rescue Ractor::RemoteError => e
  e.cause.message
end
