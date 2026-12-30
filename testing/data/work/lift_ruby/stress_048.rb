class SeqThrown < StandardError
    attr_reader :value
    def initialize(value)
        @value = value
        super("thrown value")
    end
end
SEQ_TOLERATED = [
    TypeError, ArgumentError, NameError, IndexError, RangeError, FrozenError, RegexpError, EncodingError,
    ZeroDivisionError
].freeze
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
def __append(object, value)
    if Hash === object
        object[(object.keys.grep(Integer).max || -1) + 1] = value
    elsif object.respond_to?(:<<)
        object << value
    end
    value
rescue *SEQ_TOLERATED
    value
end
def __caught(error)
    SeqThrown === error ? error.value : error
end
v24 = []
v12 = false
v22 = ""
v39 = __append((v12 ||= []), v22)
v18 = (-9223372036854775808)
puts("text\n\"q\" $x \#{y}", (-7), 9223372036854775807, 0, true, "caf\u{e9} \u{2603}", v24, v39, true, "\x00\xFF".b, v18, v12, v39)
puts(1208925819614629174706176)
v17 = 9223372036854775807
v19 = Float::MAX
v20 = Float::EPSILON
v21 = (-Float::INFINITY)
v23 = ("A" * 65536)
begin
    while true
        break
        v29 = (v23 < 1.5 rescue __php_op(:<, v23, 1.5))
        break unless v29
        v35 = 0
        v35 = (v35 + 1 rescue __num(v35) + 1)
        v26 = 0
        v43 = v26
        v26 = (v26 + 1 rescue __num(v26) + 1)
    end
    v33 = (v21 % v43 rescue __php_op(:%, v21, v43))
    sw_34 = 0
    while true
        if sw_34 <= 0
        end
        break
    end
rescue StandardError, SystemStackError => v47
    v47 = __caught(v47)
end
