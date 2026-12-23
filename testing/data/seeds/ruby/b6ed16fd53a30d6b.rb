    ENV.each_value do |value|
      value.should.be_locale_env
    end
