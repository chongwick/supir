      def hello; end
      s = method("hello").to_proc.to_s
      if s.include? __FILE__
        s.should =~ /^#<Proc:([^ ]*?) #{Regexp.escape __FILE__}:#{__LINE__ - 3} \(lambda\)>$/
      else
        s.should =~ /^#<Proc:([^ ]*?) \(lambda\)>$/
      end
