    if RUBY_PLATFORM =~ /mswin|mingw/
      env_encoding = Encoding::UTF_8
    else
      env_encoding = Encoding.find("locale")
    end
    ENV.each {|k, v|
      assert_equal(env_encoding, k.encoding, proc {"key(#{k.encoding})=#{k.dump}"})
      assert_equal(env_encoding, v.encoding, proc {"key(#{k.encoding})=#{k.dump}\n" "value(#{v.encoding})=#{v.dump}"})
    }
