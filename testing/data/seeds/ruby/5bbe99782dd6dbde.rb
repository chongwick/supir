  obj = Thread.new{}
  begin
    r = Ractor.new obj do |msg|
      msg
    end
  rescue Ractor::Error => e
    e.message
  else
    'ng'
  end
