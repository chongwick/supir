    class DefRespondToMissingPSpec
      def respond_to_missing?
      end
    end
    DefRespondToMissingPSpec.private_instance_methods(false).should.include?(:respond_to_missing?)
