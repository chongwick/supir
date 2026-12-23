    object = []
    object << object

    loaded = Marshal.load(Marshal.dump(object), false)
    assert_same loaded, loaded.first
