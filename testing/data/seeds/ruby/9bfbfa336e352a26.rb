    mod = Module.new do
      def self.name
        "ModuleName"
      end

      def self.inspect
        "<unusable info>"
      end
    end

    -> { mod::DOES_NOT_EXIST }.should.raise(NameError, /uninitialized constant ModuleName::DOES_NOT_EXIST/)
