    iset = Set.new.compare_by_identity

    # 1. Intersection (&)
    assert_predicate(iset & [1, 2], :compare_by_identity?)

    # 2. Collect! / Map!
    iset_collect = Set["a", "b"].compare_by_identity
    iset_collect.collect! { |x| x }
    assert_predicate(iset_collect, :compare_by_identity?)

    # 3. Flatten / Flatten!
    iset_flat = Set[Set[1, 2]].compare_by_identity
    assert_predicate(iset_flat.flatten, :compare_by_identity?)
    iset_flat.flatten!
    assert_predicate(iset_flat, :compare_by_identity?)

    # 4. Classify
    iset_classify = Set["a", "b"].compare_by_identity
    classified = iset_classify.classify { |x| x }
    classified.each_value do |subset|
      assert_predicate(subset, :compare_by_identity?)
    end

    # 5. Divide (arity 1 and arity 2)
    iset_divide1 = Set["a", "b"].compare_by_identity
    divided1 = iset_divide1.divide { |x| x }
    divided1.each do |subset|
      assert_predicate(subset, :compare_by_identity?)
    end

    iset_divide2 = Set["a", "b"].compare_by_identity
    divided2 = iset_divide2.divide { |x, y| x == y }
    divided2.each do |subset|
      assert_predicate(subset, :compare_by_identity?)
    end
