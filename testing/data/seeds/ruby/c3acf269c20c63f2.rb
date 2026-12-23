    mod = Module.new do
      def self.name
        "ModuleName"
      end

      def self.inspect
        raise "<unusable info>"
      end
    end
    assert_raise_with_message(NameError, /ModuleName/) {mod::DOES_NOT_EXIST}
