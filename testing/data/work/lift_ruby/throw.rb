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
    raise(__thrown("text"))
rescue StandardError, SystemStackError => v5
    v5 = __caught(v5)
    puts(v5)
ensure
    puts("last")
end
