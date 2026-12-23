    module ClassSpecs
      class NoSuperclassSet
      end

      -> {
        class NoSuperclassSet < String
        end
      }.should.raise(TypeError, "superclass mismatch for class NoSuperclassSet")
    end
