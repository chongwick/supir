    class DefInitializeCopySpec
      def initialize_copy
      end
    end
    DefInitializeCopySpec.private_instance_methods(false).should.include?(:initialize_copy)
