  class Ractor
    def setup
      @foo = ''
    end
  end

  shared = Ractor.new{}

  begin
    shared.setup
  rescue Ractor::IsolationError => e
    e.message
  end
