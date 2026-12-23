  module M
    @@cv = 'hello'.freeze
    def self.cv
      @@cv
    end
  end

  class C
    include M
    def self.cv
      @@cv
    end
  end

  Ractor.new { C.cv }.value
