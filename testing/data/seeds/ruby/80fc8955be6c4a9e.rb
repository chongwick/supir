    main = TOPLEVEL_BINDING.receiver
    main.private_methods(false).should.include?(:ruby2_keywords)
