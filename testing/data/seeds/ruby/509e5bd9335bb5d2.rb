    class E
      include Enumerable
      def each(&block)
        [1, 2, 3].each(&block)
      end
    end
    E.new.find {|x| x == 2 }
