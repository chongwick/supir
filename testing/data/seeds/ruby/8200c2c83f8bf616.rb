    assert_equal('', File.extname('a'))
    ext = '.rb'
    assert_equal(ext, File.extname('a.rb'))
    assert_equal(ext, File.extname('.a.rb'))
    assert_equal(ext, File.extname('a/b/d/test.rb'))
    assert_equal(ext, File.extname('.a/b/d/test.rb'))
    unless /mswin|mingw/ =~ RUBY_PLATFORM
      # trailing spaces and dots are ignored on NTFS.
      ext = '.'
    end
    assert_equal(ext, File.extname('a.rb.'))
    if /mswin|mingw/ =~ RUBY_PLATFORM
      # trailing spaces and dots are ignored on NTFS.
      ext = ''
    end
    assert_equal(ext, File.extname('a.'))
    assert_equal('', File.extname('.x'))
    assert_equal('', File.extname('..x'))
