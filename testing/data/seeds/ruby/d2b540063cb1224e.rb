begin
    lineno = __LINE__; [1, 2].inject(:tap)
  rescue ArgumentError
    assert_equal("#{ __FILE__ }:#{ lineno }:in 'Kernel#tap'", $!.backtrace[0].to_s)
end
