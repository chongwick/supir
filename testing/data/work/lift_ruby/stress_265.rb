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
def __caught(error)
    SeqThrown === error ? error.value : error
end
begin
    v15 = 3
    puts(v15)
    v8 = nil
    raise(__thrown(v8))
rescue TypeError, ArgumentError => v6
    v6 = __caught(v6)
    return
    retry
    v15 = 3
    puts(v15)
    v8 = nil
    raise(__thrown("done"))
ensure
    puts(v15)
end
