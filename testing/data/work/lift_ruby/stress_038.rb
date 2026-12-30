class SeqThrown < StandardError
    attr_reader :value
    def initialize(value)
        @value = value
        super("thrown value")
    end
end
SEQ_FUNCTIONS = %w[Array Float Integer String caller format printf rand sprintf srand].freeze
SEQ_TOLERATED = [
    TypeError, ArgumentError, NameError, IndexError, RangeError, FrozenError, RegexpError, EncodingError,
    ZeroDivisionError
].freeze
def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
end
def __num(value)
    case value
    when Integer, Float then value
    when true then 1
    when String
        value = value[0, 64]
        value.include?(".") ? value.to_f : value.to_i
    else 0
    end
end
def __math(op, left, right)
    if %i[& | ^ << >>].include?(op)
        left = __to_i(left)
        right = __to_i(right)
        right &= 31 if op == :<< || op == :>>
    end
    left.public_send(op, right)
end
def __php_try(op, left, right)
    left.public_send(op, right)
rescue StandardError
    __php_op(op, left, right)
end
def __php_op(op, left, right)
    return right.merge(left) if op == :+ && Hash === left && Hash === right
    __math(op, __num(left), __num(right))
rescue ZeroDivisionError
    raise
rescue StandardError
    0
end
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
def __foreign(name, *args, **named, &block)
    if SEQ_FUNCTIONS.include?(name)
        begin
            __send__(name, *args, **named)
        rescue *SEQ_TOLERATED
            nil
        end
    elsif !name.start_with?("__") && (Object.private_method_defined?(name, false) || Object.method_defined?(name, false))
        __send__(name, *args, **named, &block)
    end
end
def __thrown(value)
    Exception === value || (Class === value && value <= Exception) ? value : SeqThrown.new(value)
end
def fact_15(*, **v17)
    v20 = 9223372036854775807
    v34 = __foreign("strlen", "builtin")
    v19 = (v34 <= 1 rescue __php_op(:<=, v34, 1))
    puts(v19)
    v8 = nil
    v26 = fact_15(v8)
    return v26
end
v34 = __foreign("strlen", "builtin")
v19 = (v34 <= 1 rescue __php_op(:<=, v34, 1))
puts(v19)
v8 = nil
v26 = fact_15(v8)
v20 = __php_try(:*, method(:fact_15), v26)
puts(v20)
begin
    v3 = StandardError.new(v20)
    raise(v3)
    v30 = fact_15(6)
    v32 = __assert(v30, 720)
    raise(__thrown(v32))
    v20 = __php_try(:*, method(:fact_15), v26)
    if v19
        v20 = 1
    end
rescue StandardError => v43
end
