  $stderr = STDOUT
  5000.times do
    begin
      eval "0 rescue break"
    rescue SyntaxError
    end
  end
