    if Dir.respond_to? :for_fd
      begin
        new_dir = Dir.new('..')
        for_fd_dir = Dir.for_fd(new_dir.fileno)
        assert_equal(new_dir.chdir{Dir.pwd}, for_fd_dir.chdir{Dir.pwd})
      ensure
        new_dir&.close
        if for_fd_dir
          assert_raise(Errno::EBADF) { for_fd_dir.close }
        end
      end
    else
      assert_raise(NotImplementedError) { Dir.for_fd(0) }
    end
