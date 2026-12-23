      Class.private_instance_methods(false).should_not.include?(:initialize)
      Class.instance_methods(false).should_not.include?(:initialize)
