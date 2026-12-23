    assert_file.fnmatch('cat', 'cat')
    assert_file.not_fnmatch('cat', 'category')
    assert_file.not_fnmatch('cat', 'wildcat')
