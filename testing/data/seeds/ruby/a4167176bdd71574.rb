    mod = Module.new do
      def self.name
        nil
      end

      def self.inspect
        "<unusable info>"
      end
    end

    -> { mod::DOES_NOT_EXIST }.should.raise(NameError, /uninitialized constant <unusable info>::DOES_NOT_EXIST/)
