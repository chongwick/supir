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
    v42 = nil
    v44 = (v42 == 2)
    if v44
    end
    if 0
    end
    v3 = StandardError.new(9223372036854775807)
    raise(__thrown(v3))
rescue StandardError, SystemStackError => v6
    v6 = __caught(v6)
    v7 = v6.getMessage()
    puts(v7)
rescue TypeError, ArgumentError => v6
    v6 = __caught(v6)
    raise(__thrown(v6))
ensure
    puts("done")
end
def late_71(v77 = nil, *v78)
    def inner_79(*)
        return method(:inner_79)
    end
    v82 = inner_79()
    return v82
end
