    class DefInitializeCloneSpec
      def initialize_clone
      end
    end
    DefInitializeCloneSpec.private_instance_methods(false).should.include?(:initialize_clone)
