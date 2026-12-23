    omit if GC::INTERNAL_CONSTANTS[:HEAP_COUNT] == 1

    require 'objspace'
    base_slot_size = 64
    small_obj_size = (base_slot_size / 2)
    large_obj_size = base_slot_size * 2

    a = "a" * small_obj_size
    b = "a" * large_obj_size

    res = "#{a}, #{b}"
    dump_res = ObjectSpace.dump(res)
    dump_orig = ObjectSpace.dump(a)
    new_slot_size = Integer(dump_res.match(/"slot_size":(\d+)/)[1])
    orig_slot_size = Integer(dump_orig.match(/"slot_size":(\d+)/)[1])

    assert_match(/"embedded":true/, dump_res)
    assert_operator(new_slot_size, :>, orig_slot_size)
