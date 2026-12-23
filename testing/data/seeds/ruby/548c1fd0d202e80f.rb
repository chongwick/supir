      assert_nothing_raised do
        RubyVM::InstructionSequence.compile_file_prism(__FILE__)
      end

      error = assert_raise Errno::ENOENT do
        RubyVM::InstructionSequence.compile_file_prism("idontexist.rb")
      end

      assert_equal "No such file or directory - idontexist.rb", error.message

      assert_raise TypeError do
        RubyVM::InstructionSequence.compile_file_prism(nil)
      end

      assert_nothing_raised(Errno::EMFILE, Errno::ENFILE) do
        10000.times do
          RubyVM::InstructionSequence.compile_file_prism(File::NULL)
        end
      end
