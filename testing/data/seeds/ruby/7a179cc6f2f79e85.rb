  Ractor.new{
    own = Object.new
    seen = false
    ObjectSpace.each_object{|o| seen = true if o.equal?(own)}
    seen
  }.value
