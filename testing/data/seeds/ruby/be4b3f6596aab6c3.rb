$stderr = STDOUT
begin
  eval %q{
    1.times{
      retry
    }
  }
rescue SyntaxError => e
  e.message
end
