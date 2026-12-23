    omit unless /darwin|linux/.match(RUBY_PLATFORM)

    gc_name = (ENV['RUBY_GC_LIBRARY'] || "default")
    assert_equal gc_name, GC.config[:implementation]
