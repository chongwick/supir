  a = nil
  1.times{|e|
    begin
    rescue => err
    end
    a = err.class
  }
  a
