      lambda { |_,_| }.should.instance_of?(Proc) # rubocop:disable Style/Lambda
      -> _,_ {}.should.instance_of?(Proc)
      Proc.new { |_,_| }.should.instance_of?(Proc)
