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
return
return
v6 = nil
puts(v6)
begin
    raise(__thrown(v6))
rescue TypeError, ArgumentError => v6
    v6 = __caught(v6)
    return
    raise(0)
end
return
puts("boom")
