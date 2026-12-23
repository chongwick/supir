  module M
    refine String do
      def foo; 'r'; end
    end
  end

  rp = Proc.new{ ''.foo }.refined(M)
  Ractor.new(&rp).value
