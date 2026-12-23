class SeqThrown < StandardError
    attr_reader :value
    def initialize(value)
        @value = value
        super("thrown value")
    end
end
def __thrown(value)
    Exception === value || (Class === value && value <= Exception) ? value : SeqThrown.new(value)
end
begin
    v15 = (-Float::INFINITY)
    v29 = nil
    puts(v29)
    v37 = nil
    v41 = (v15 < v37)
    v3 = StandardError.new(v41)
    puts(v3)
    v31 = nil
    raise(__thrown(v31))
    v6 = nil
    raise(__thrown(v6))
ensure
    puts((-Float::INFINITY))
    v14 = nil
    puts(v15)
    return
end
