begin
    class DefSpecNested
      OBJ = Object.new
      OBJ.instance_eval do
        def create_method_in_instance_eval(a = (def arg_method; end))
          def body_method; end
        end
      end
    end

    obj = DefSpecNested::OBJ
    obj.create_method_in_instance_eval

    obj.should.respond_to? :arg_method
    obj.should.respond_to? :body_method

    DefSpecNested.should_not.method_defined? :arg_method
    DefSpecNested.should_not.method_defined? :body_method
  ensure
    DefSpecNested.send(:remove_const, :OBJ)
end
