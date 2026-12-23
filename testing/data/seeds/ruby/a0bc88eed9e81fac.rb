      Encoding.default_internal = internal = Encoding::IBM437

      ENV.each_pair do |key, value|
        key.encoding.should.equal?(internal)
        if value.ascii_only?
          value.encoding.should.equal?(internal)
        end
      end
