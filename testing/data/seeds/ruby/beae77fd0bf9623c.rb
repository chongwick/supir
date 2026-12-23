  class Object
    def return_eigenclass
      class << self
        return self
      end
    end
  end
  s = +"foo"
  s.return_eigenclass == class << s; self; end
