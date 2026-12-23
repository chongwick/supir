    bug7507 = '[ruby-core:51510]'
    {
      slice_before: //,
      slice_after: //,
      with_index: nil,
      cycle: nil,
      each_with_object: 42,
      each_slice: 42,
      each_entry: nil,
      each_cons: 42,
    }.each do |method, arg|
      assert_equal Enumerator::Lazy, [].lazy.send(method, *arg).class, bug7507
    end
    assert_equal Enumerator::Lazy, [].lazy.chunk{}.class, bug7507
    assert_equal Enumerator::Lazy, [].lazy.slice_when{}.class, bug7507
