    kw = {}
    h = {a: 1}
    a = []
    assert_equal([], [**{}])
    assert_equal([], [**kw])
    assert_equal([h], [**h])
    assert_equal([{}], [{}])
    assert_equal([kw], [kw])
    assert_equal([h], [h])

    assert_equal([1], [1, **{}])
    assert_equal([1], [1, **kw])
    assert_equal([1, h], [1, **h])
    assert_equal([1, {}], [1, {}])
    assert_equal([1, kw], [1, kw])
    assert_equal([1, h], [1, h])

    assert_equal([], [*a, **{}])
    assert_equal([], [*a, **kw])
    assert_equal([h], [*a, **h])
    assert_equal([{}], [*a, {}])
    assert_equal([kw], [*a, kw])
    assert_equal([h], [*a, h])

    assert_equal([1], [1, *a, **{}])
    assert_equal([1], [1, *a, **kw])
    assert_equal([1, h], [1, *a, **h])
    assert_equal([1, {}], [1, *a, {}])
    assert_equal([1, kw], [1, *a, kw])
    assert_equal([1, h], [1, *a, h])

    assert_equal([], [**kw, **kw])
    assert_equal([], [**kw, **{}, **kw])
    assert_equal([1], [1, **kw, **{}, **kw])

    assert_equal([{}], [{}, **kw, **kw])
    assert_equal([kw], [kw, **kw, **kw])
    assert_equal([h], [h, **kw, **kw])
    assert_equal([h, h], [h, **kw, **kw, **h])

    assert_equal([h, {:a=>2}], [h, **{}, **h, a: 2])
    assert_equal([h, h], [h, **{}, a: 2, **h])
    assert_equal([h, h], [h, a: 2, **{}, **h])
    assert_equal([h, h], [h, a: 2, **h, **{}])
    assert_equal([h, {:a=>2}], [h, **h, a: 2, **{}])
    assert_equal([h, {:a=>2}], [h, **h, **{}, a: 2])
