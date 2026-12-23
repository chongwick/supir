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
def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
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
def __js_op(op, left, right)
    plain = [left, right].all? { |value| Numeric === value || value.nil? || value == true || value == false }
    return "#{left}#{right}" if op == :+ && !plain
    return false if %i[< <= > >=].include?(op) && (left.nil? || right.nil?)
    left = __num(left)
    right = __num(right)
    left = left.to_f if op == :/ || op == :% || op == :**
    __math(op, left, right)
rescue StandardError
    0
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
v39 = nil
v38 = nil
v36 = nil
while (v39 = __php_try(:<, (v36 = 0), (v38 = 9)))
    break
    v36 = (v36 + 1 rescue __num(v36) + 1)
    v35 = []
    puts(v35)
    v14 = nil
    v43 = (v14 % v38 rescue __php_op(:%, v14, v38))
    v43 = (v43 + 1 rescue __num(v43) + 1)
end
v1 = 0
v2 = nil
v2 = ->(v4 = nil, *) do
    begin
        v29 = __append((v39 ||= []), 0)
        case v29
            when (v35 = [])
                return
        end
        return
        v15 = []
        puts(v15)
        v34 = nil
        sw_24 = case v1
        when v34 then 0
        else 1
        end
        while true
            if sw_24 <= 0
                return
            end
            if sw_24 <= 1
                return
                break
            end
            break
        end
    rescue StandardError, SystemStackError => v61
        v61 = __caught(v61)
    end
    v19 = (0 < v4 rescue __php_op(:<, 0, v4))
    v1 = (v1 + v19 rescue __js_op(:+, v1, v19))
    if __js_true(v2)
        v9 = (v14.respond_to?(:call) ? v14.call(v4) : nil)
        v35 = []
        v49 = __append((v35 ||= []), v36)
    end
    return v1
end
v12 = v2.call(2)
puts(v12)
v35 = []
puts(v35)
v14 = nil
