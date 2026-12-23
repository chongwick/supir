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
def __invoke(value, ...)
    value.respond_to?(:call) ? value.call(...) : nil
end
def __caught(error)
    SeqThrown === error ? error.value : error
end
v28 = nil
v48 = nil
v16 = nil
v13 = ((-0.0) + v16 rescue __js_op(:+, (-0.0), v16))
puts(3)
v26 = nil
puts(v26)
v60 = nil
v4 = [v13, 2, v60]
v5 = nil
v48 = ->(v50 = nil, *) do
    v24 = __invoke(3, 2)
    puts(v24)
    v25 = nil
    v47 = (v25 + v50)
    if __js_true(v5)
        begin
            v35 = (0 % 3 rescue __php_op(:%, 0, 3))
            sw_36 = case v35
            when 0 then 0
            else 1
            end
            while true
                if sw_36 <= 0
                    return
                end
                if sw_36 <= 1
                    v27 = []
                    v41 = __append((v27 ||= []), 0)
                end
                break
            end
            return
        rescue StandardError, SystemStackError => v64
            v64 = __caught(v64)
        end
        v27 = []
        puts(v27)
        v46 = nil
        v55 = (v48.respond_to?(:call) ? v48.call(v46) : nil)
    end
    return (-0.0)
end
while true
    v5 = v4.shift()
    v24 = __invoke(3, 2)
    puts(v24)
    v25 = nil
    v8 = v25
    break unless (-0.0)
    while __php_try(:<, (v28 = 0), v48.call(2))
        v28 += 1
        break
        v19 = (v13 < 5 rescue __js_op(:<, v13, 5))
        v19 = (v19 + 1 rescue __num(v19) + 1)
        v35 = (v28 % 3 rescue __php_op(:%, v28, 3))
        if v35
            v14 = ->(*, **v16) do
                v13 = ((-0.0) + v16 rescue __js_op(:+, (-0.0), v16))
                if v19
                    v21 = (v60.respond_to?(:call) ? v60.call(v16) : nil)
                end
                return v13
            end
            v8 = (Float::MAX < 9223372036854775807)
        end
    end
    puts(v14)
end
