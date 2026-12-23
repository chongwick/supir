    binding = :none
    TracePoint.new(:c_call){|tp|
      binding = tp.binding
    }.enable{
      1.object_id
    }
    assert_nil(binding)
