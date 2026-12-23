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
v8 = nil
v1 = []
v2 = Float::EPSILON
while true
    def gen_21(*)
        v23 = nil
        v25 = nil
        v28 = nil
    end
    next
    v39 = 5
    v39 = (v39 - 0 rescue __js_op(:-, v39, 0))
    v44 = (v39 > "now a string" rescue __js_op(:>, v39, "now a string"))
    break unless v44
    v11 = 0
    v11 = (v11 - 1 rescue __num(v11) - 1)
    v6 = v11
    sw_10 = case v6
    when __php_try(:%, v2, (v8 = 3)) then 0
    else 1
    end
    while true
        if sw_10 <= 0
            rdo_3 = true
            break
            nxt_3 = true
            break
        end
        if sw_10 <= 1
            v15 = __append((v1 ||= []), v2)
            rdo_3 = true
            break
        end
        break
    end
    if nxt_3
        nxt_3 = false
        next
    end
    if rdo_3
        rdo_3 = false
        redo
    end
    break
    begin
    rescue StandardError, SystemStackError => v53
        v53 = __caught(v53)
    end
    v8 = (v8 + 1 rescue __num(v8) + 1)
end
puts(v1)
return
