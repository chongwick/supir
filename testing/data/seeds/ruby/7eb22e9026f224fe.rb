  unless ''.respond_to? :lines
    class String
      def lines
        self
      end
    end
  end

  ('a').lines.map{|e|
    break :ok
  }
