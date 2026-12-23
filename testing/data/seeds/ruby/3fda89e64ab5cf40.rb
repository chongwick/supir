      Encoding.default_internal = nil

      ENV.each_pair do |key, value|
        key.should.be_locale_env
        value.should.be_locale_env
      end
