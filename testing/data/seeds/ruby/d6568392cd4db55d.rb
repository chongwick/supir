    binding = :none
    TracePoint.new(:c_return){|tp|
      binding = tp.binding
    }.enable{
      1.object_id
    }
    assert_nil(binding)
