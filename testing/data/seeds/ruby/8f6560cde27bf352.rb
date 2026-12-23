    ENV.to_a.each do |key, value|
      key.should.be_locale_env
      value.should.be_locale_env
    end
