    class DefInitializeSpec
      def initialize
      end
    end
    DefInitializeSpec.private_instance_methods(false).should.include?(:initialize)
