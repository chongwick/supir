    Encoding.aliases.keys.each do |enc_alias|
      Encoding.find(enc_alias).should.instance_of?(Encoding)
    end
