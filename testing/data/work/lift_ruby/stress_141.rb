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
    v3 = StandardError.new("boom")
    raise(__thrown(v3))
rescue StandardError, SystemStackError => v6
    v6 = __caught(v6)
    raise(__thrown(v6))
    v23 = (9223372036854775807 < 9223372036854775807)
    if v23
        v26 = StandardError.new("again")
        raise(v26)
    end
    puts("again")
    retry
ensure
    puts("done")
end
