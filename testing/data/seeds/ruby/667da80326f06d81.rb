    rex = /this (?<is>is) [aA] (?<pat>pate?rn)/
    rex.named_captures.values.each do |value|
      value.should.instance_of?(Array)
    end
