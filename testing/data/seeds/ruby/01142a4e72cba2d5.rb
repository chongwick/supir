    ENV.values.each do |value|
      value.should.be_locale_env
    end
